using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Skillio.Data.Context;
using Skillio.Data.Entities;
using Skillio.Data.Entities.Enums;
using Skillio.Services.DTOs.Assessment;
using Skillio.Services.Exceptions;
using Skillio.Services.Interfaces.Assessment;

namespace Skillio.Services.Services.Assessment;

public class AssessmentService : IAssessmentService
{
    private const int RequiredInformativeAnswers = 6;

    private readonly AppDbContext _context;
    private readonly UserManager<User> _userManager;

    public AssessmentService(
        AppDbContext context,
        UserManager<User> userManager)
    {
        _context = context;
        _userManager = userManager;
    }

    public async Task<List<AssessmentQuestionResponse>> StartOrResumeAsync(
        string userId)
    {
        await ValidateStudentAsync(userId);

        var attempt = await _context.AssessmentAttempts
            .FirstOrDefaultAsync(a => a.UserId == userId);

        if (attempt is null)
        {
            attempt = new AssessmentAttempt
            {
                UserId = userId,
                Status = AssessmentAttemptStatus.InProgress,
                StartedAt = DateTime.UtcNow
            };

            _context.AssessmentAttempts.Add(attempt);
            await _context.SaveChangesAsync();
        }
        else if (attempt.Status == AssessmentAttemptStatus.Completed)
        {
            throw new BusinessException("لقد أكملت التقييم بالفعل، ولا يمكنك إعادته مرة أخرى.");
        }

        return await LoadQuestionsAsync(attempt.Id);
    }

    public async Task<List<AssessmentQuestionResponse>> GetQuestionsAsync(
        string userId)
    {
        await ValidateStudentAsync(userId);

        var attempt = await GetInProgressAttemptAsync(userId);

        return await LoadQuestionsAsync(attempt.Id);
    }

    public async Task SaveAnswerAsync(
        string userId,
        SubmitAssessmentAnswerRequest request)
    {
        await ValidateStudentAsync(userId);

        var attempt = await GetInProgressAttemptAsync(userId);

        var questionExists = await _context.AssessmentQuestions
            .AnyAsync(q => q.Id == request.QuestionId && q.IsActive);

        if (!questionExists)
        {
            throw new BusinessException("السؤال غير موجود أو غير متاح.");
        }

        var optionExists = await _context.QuestionOptions
            .AnyAsync(o =>
                o.Id == request.SelectedOptionId &&
                o.QuestionId == request.QuestionId);

        if (!optionExists)
        {
            throw new BusinessException("الاختيار لا ينتمي إلى السؤال المحدد.");
        }

        var existingAnswer = await _context.AttemptAnswers
            .FirstOrDefaultAsync(a =>
                a.AttemptId == attempt.Id &&
                a.QuestionId == request.QuestionId);

        if (existingAnswer is null)
        {
            var answer = new AttemptAnswer
            {
                AttemptId = attempt.Id,
                QuestionId = request.QuestionId,
                SelectedOptionId = request.SelectedOptionId,
                AnsweredAt = DateTime.UtcNow
            };

            _context.AttemptAnswers.Add(answer);
        }
        else
        {
            existingAnswer.SelectedOptionId = request.SelectedOptionId;
            existingAnswer.AnsweredAt = DateTime.UtcNow;
        }

        await _context.SaveChangesAsync();
    }

    public async Task<AssessmentResultResponse> CompleteAsync(string userId)
    {
        await ValidateStudentAsync(userId);

        var attempt = await _context.AssessmentAttempts
            .FirstOrDefaultAsync(a => a.UserId == userId);

        if (attempt is null)
        {
            throw new BusinessException("لم تبدأ التقييم بعد.");
        }

        if (attempt.Status == AssessmentAttemptStatus.Completed)
        {
            return await BuildStoredResultAsync(attempt);
        }

        var answers = await _context.AttemptAnswers
            .Where(a => a.AttemptId == attempt.Id)
            .Select(a => new
            {
                a.QuestionId,
                a.SelectedOptionId,
                a.SelectedOption.IsNeutral
            })
            .ToListAsync();

        var informativeAnswers = answers
            .Where(a => !a.IsNeutral)
            .ToList();

        if (informativeAnswers.Count < RequiredInformativeAnswers)
        {
            throw new BusinessException(
                $"يجب الإجابة عن {RequiredInformativeAnswers} أسئلة مفيدة على الأقل لإكمال التقييم.");
        }

        var questionIds = informativeAnswers
            .Select(a => a.QuestionId)
            .Distinct()
            .ToList();

        var weights = await _context.OptionTrackWeights
            .Where(w =>
                questionIds.Contains(w.QuestionOption.QuestionId) &&
                !w.QuestionOption.IsNeutral)
            .Select(w => new
            {
                QuestionId = w.QuestionOption.QuestionId,
                OptionId = w.QuestionOptionId,
                TrackId = w.TrackId,
                w.Weight
            })
            .ToListAsync();

        var tracks = await _context.Tracks
            .AsNoTracking()
            .Where(t => t.IsActive)
            .Select(t => new
            {
                t.Id,
                t.Name,
                t.SortOrder
            })
            .ToListAsync();

        var scores = new List<(int TrackId, string TrackName, int SortOrder, decimal Score)>();

        foreach (var track in tracks)
        {
            decimal totalScore = 0;
            decimal maximumPossibleScore = 0;

            foreach (var answer in informativeAnswers)
            {
                var questionWeights = weights
                    .Where(w =>
                        w.QuestionId == answer.QuestionId &&
                        w.TrackId == track.Id)
                    .ToList();

                if (questionWeights.Count == 0)
                {
                    continue;
                }

                var maximumQuestionWeight = questionWeights.Max(w => w.Weight);

                if (maximumQuestionWeight <= 0)
                {
                    continue;
                }

                maximumPossibleScore += maximumQuestionWeight;

                var selectedWeight = questionWeights
                    .Where(w => w.OptionId == answer.SelectedOptionId)
                    .Select(w => w.Weight)
                    .FirstOrDefault();

                totalScore += selectedWeight;
            }

            if (maximumPossibleScore > 0)
            {
                var percentage = Math.Round(
                    totalScore / maximumPossibleScore * 100,
                    2,
                    MidpointRounding.AwayFromZero);

                scores.Add((
                    track.Id,
                    track.Name,
                    track.SortOrder,
                    percentage));
            }
        }

        var bestResult = scores
            .Where(s => s.Score > 0)
            .OrderByDescending(s => s.Score)
            .ThenBy(s => s.SortOrder)
            .FirstOrDefault();

        var hasRecommendation = bestResult.TrackId != 0;

        attempt.Status = AssessmentAttemptStatus.Completed;
        attempt.CompletedAt = DateTime.UtcNow;

        if (hasRecommendation)
        {
            attempt.RecommendedTrackId = bestResult.TrackId;
            attempt.RecommendationScore = bestResult.Score;
            attempt.RecommendationReason =
                "بناءً على إجاباتك، هذا التراك هو الأقرب لاهتماماتك.";
        }
        else
        {
            attempt.RecommendedTrackId = null;
            attempt.RecommendationScore = null;
            attempt.RecommendationReason = null;
        }

        await _context.SaveChangesAsync();

        return new AssessmentResultResponse
        {
            HasRecommendation = hasRecommendation,
            RecommendedTrackId = hasRecommendation ? bestResult.TrackId : null,
            RecommendedTrackName = hasRecommendation ? bestResult.TrackName : null,
            Score = hasRecommendation ? bestResult.Score : null,
            Reason = attempt.RecommendationReason,
            AnsweredQuestions = informativeAnswers.Count,
            RequiredAnswers = RequiredInformativeAnswers
        };
    }

    private async Task ValidateStudentAsync(string userId)
    {
        var user = await _userManager.FindByIdAsync(userId);

        if (user is null || user.Role != "Student" || user.IsBlocked)
        {
            throw new BusinessException("الطالب غير موجود أو غير مسموح له باستخدام هذه الخدمة.");
        }
    }

    private async Task<AssessmentAttempt> GetInProgressAttemptAsync(
        string userId)
    {
        var attempt = await _context.AssessmentAttempts
            .FirstOrDefaultAsync(a => a.UserId == userId);

        if (attempt is null)
        {
            throw new BusinessException("لم تبدأ التقييم بعد.");
        }

        if (attempt.Status != AssessmentAttemptStatus.InProgress)
        {
            throw new BusinessException("محاولة التقييم ليست قيد التنفيذ.");
        }

        return attempt;
    }

    private async Task<List<AssessmentQuestionResponse>> LoadQuestionsAsync(
        int attemptId)
    {
        var questions = await _context.AssessmentQuestions
            .AsNoTracking()
            .Where(q => q.IsActive)
            .OrderBy(q => q.SortOrder)
            .Select(q => new AssessmentQuestionResponse
            {
                Id = q.Id,
                Text = q.Text,
                SortOrder = q.SortOrder,
                Options = q.Options
                    .OrderBy(o => o.SortOrder)
                    .Select(o => new QuestionOptionResponse
                    {
                        Id = o.Id,
                        Text = o.Text,
                        SortOrder = o.SortOrder
                    })
                    .ToList()
            })
            .ToListAsync();

        var answers = await _context.AttemptAnswers
            .AsNoTracking()
            .Where(a => a.AttemptId == attemptId)
            .Select(a => new
            {
                a.QuestionId,
                a.SelectedOptionId
            })
            .ToDictionaryAsync(a => a.QuestionId, a => a.SelectedOptionId);

        foreach (var question in questions)
        {
            if (answers.TryGetValue(question.Id, out var selectedOptionId))
            {
                question.SelectedOptionId = selectedOptionId;
            }
        }

        return questions;
    }

    private async Task<AssessmentResultResponse> BuildStoredResultAsync(
        AssessmentAttempt attempt)
    {
        var trackName = attempt.RecommendedTrackId.HasValue
            ? await _context.Tracks
                .Where(t => t.Id == attempt.RecommendedTrackId.Value)
                .Select(t => t.Name)
                .FirstOrDefaultAsync()
            : null;

        var informativeAnswersCount = await _context.AttemptAnswers
            .CountAsync(a =>
                a.AttemptId == attempt.Id &&
                !a.SelectedOption.IsNeutral);

        return new AssessmentResultResponse
        {
            HasRecommendation = attempt.RecommendedTrackId.HasValue,
            RecommendedTrackId = attempt.RecommendedTrackId,
            RecommendedTrackName = trackName,
            Score = attempt.RecommendationScore,
            Reason = attempt.RecommendationReason,
            AnsweredQuestions = informativeAnswersCount,
            RequiredAnswers = RequiredInformativeAnswers
        };
    }
}
