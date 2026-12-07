using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;
using Skillio.Data.Context;
using Skillio.Data.Entities;

namespace Skillio.Data.SeedData;

public static class CatalogSeeder
{
    private const string FileName = "Skillio_Catalog_Seed_Data.json";

    public static async Task SeedAsync(
        AppDbContext context,
        CancellationToken cancellationToken = default)
    {
        var filePath = Path.Combine(
            AppContext.BaseDirectory,
            "SeedData",
            FileName);

        if (!File.Exists(filePath))
        {
            throw new FileNotFoundException(
                $"Skillio catalog seed file was not found: {filePath}");
        }

        var json = await File.ReadAllTextAsync(filePath, cancellationToken);

        var data = JsonSerializer.Deserialize<CatalogSeedData>(
            json,
            new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true
            });

        if (data is null)
        {
            throw new InvalidOperationException(
                "Skillio catalog seed data could not be loaded.");
        }

        await using var transaction =
            await context.Database.BeginTransactionAsync(cancellationToken);

        var tracks = await SeedTracksAsync(context, data, cancellationToken);
        var skills = await SeedSkillsAsync(context, data, cancellationToken);

        await SeedTrackSkillsAsync(
            context, data, tracks, skills, cancellationToken);

        await SeedRoadmapsAsync(
            context, data, tracks, cancellationToken);

        await SeedAssessmentAsync(
            context, data, tracks, cancellationToken);

        await transaction.CommitAsync(cancellationToken);
    }

    private static async Task<Dictionary<string, Track>> SeedTracksAsync(
        AppDbContext context,
        CatalogSeedData data,
        CancellationToken cancellationToken)
    {
        var existing = await context.Tracks.ToListAsync(cancellationToken);

        var tracks = existing.ToDictionary(
            track => track.Name,
            StringComparer.OrdinalIgnoreCase);

        var order = 1;

        foreach (var item in data.Tracks)
        {
            if (!tracks.TryGetValue(item.TrackName, out var track))
            {
                track = new Track { Name = item.TrackName };
                context.Tracks.Add(track);
                tracks.Add(item.TrackName, track);
            }

            track.Name = item.TrackName;
            track.Description = item.Description;
            track.ShortDescription = item.Description.Length <= 250
                ? item.Description
                : item.Description[..247] + "...";
            track.IconKey = GetIconKey(item.TrackName);
            track.SortOrder = order++;
            track.IsActive = true;
        }

        await context.SaveChangesAsync(cancellationToken);

        return tracks;
    }

    private static async Task<Dictionary<string, Skill>> SeedSkillsAsync(
        AppDbContext context,
        CatalogSeedData data,
        CancellationToken cancellationToken)
    {
        var existing = await context.Skills.ToListAsync(cancellationToken);

        var skills = existing.ToDictionary(
            skill => skill.Name,
            StringComparer.OrdinalIgnoreCase);

        foreach (var item in data.Skills)
        {
            if (!skills.TryGetValue(item.SkillName, out var skill))
            {
                skill = new Skill { Name = item.SkillName };
                context.Skills.Add(skill);
                skills.Add(item.SkillName, skill);
            }

            skill.Name = item.SkillName;
            skill.Category = item.Category;
            skill.IsActive = true;
        }

        await context.SaveChangesAsync(cancellationToken);

        return skills;
    }

    private static async Task SeedTrackSkillsAsync(
        AppDbContext context,
        CatalogSeedData data,
        Dictionary<string, Track> tracks,
        Dictionary<string, Skill> skills,
        CancellationToken cancellationToken)
    {
        var existing = await context.TrackSkills.ToListAsync(cancellationToken);

        var relations = existing.ToDictionary(
            item => (item.TrackId, item.SkillId));

        foreach (var item in data.TrackSkills)
        {
            if (!tracks.TryGetValue(item.TrackName, out var track))
                throw new InvalidOperationException(
                    $"Track not found in seed data: {item.TrackName}");

            if (!skills.TryGetValue(item.SkillName, out var skill))
                throw new InvalidOperationException(
                    $"Skill not found in seed data: {item.SkillName}");

            var key = (track.Id, skill.Id);

            if (!relations.TryGetValue(key, out var relation))
            {
                relation = new TrackSkill
                {
                    TrackId = track.Id,
                    SkillId = skill.Id
                };

                context.TrackSkills.Add(relation);
                relations.Add(key, relation);
            }

            relation.Priority = Enum.Parse<TrackSkillPriority>(
                item.TrackPriority, true);

            relation.Level = Enum.Parse<SkillLevel>(
                item.SuggestedLevelForTrack, true);
        }

        await context.SaveChangesAsync(cancellationToken);
    }

    private static async Task SeedRoadmapsAsync(
        AppDbContext context,
        CatalogSeedData data,
        Dictionary<string, Track> tracks,
        CancellationToken cancellationToken)
    {
        var phases = await context.RoadmapPhases.ToListAsync(cancellationToken);

        var phaseLookup = phases.ToDictionary(
            phase => (phase.TrackId, phase.Title));

        var groupedRows = data.Roadmaps
            .GroupBy(item => (item.TrackName, item.Phase))
            .ToList();

        foreach (var group in groupedRows)
        {
            if (!tracks.TryGetValue(group.Key.TrackName, out var track))
                throw new InvalidOperationException(
                    $"Roadmap track not found: {group.Key.TrackName}");

            var firstRow = group.OrderBy(
                item => int.Parse(item.Step)).First();

            var phaseOrder = int.Parse(firstRow.Step);

            var key = (track.Id, group.Key.Phase);

            if (!phaseLookup.TryGetValue(key, out var phase))
            {
                phase = new RoadmapPhase
                {
                    TrackId = track.Id,
                    Title = group.Key.Phase
                };

                context.RoadmapPhases.Add(phase);
                phaseLookup.Add(key, phase);
            }

            phase.Title = group.Key.Phase;
            phase.Description =
                $"Learning phase {phaseOrder} in the {track.Name} roadmap.";
            phase.SortOrder = phaseOrder;
        }

        await context.SaveChangesAsync(cancellationToken);

        var allSteps = await context.RoadmapSteps.ToListAsync(cancellationToken);

        var stepLookup = allSteps.ToDictionary(
            step => (step.RoadmapPhaseId, step.SortOrder));

        foreach (var group in groupedRows)
        {
            var track = tracks[group.Key.TrackName];
            var phase = phaseLookup[(track.Id, group.Key.Phase)];

            foreach (var item in group)
            {
                var stepOrder = int.Parse(item.Step);
                var key = (phase.Id, stepOrder);

                if (!stepLookup.TryGetValue(key, out var step))
                {
                    step = new RoadmapStep
                    {
                        RoadmapPhaseId = phase.Id,
                        SortOrder = stepOrder
                    };

                    context.RoadmapSteps.Add(step);
                    stepLookup.Add(key, step);
                }

                step.Title = $"Step {item.Step}";
                step.Description = string.Join(
                    Environment.NewLine,
                    $"Skills and Topics: {item.SkillsAndTopics}",
                    $"Suggested Level: {item.SuggestedLevel}",
                    $"Practical Outcome: {item.PracticalOutcome}");
            }
        }

        await context.SaveChangesAsync(cancellationToken);
    }

    private static async Task SeedAssessmentAsync(
        AppDbContext context,
        CatalogSeedData data,
        Dictionary<string, Track> tracks,
        CancellationToken cancellationToken)
    {
        var questions = await context.AssessmentQuestions
            .ToListAsync(cancellationToken);

        var questionLookup = questions.ToDictionary(
            question => question.SortOrder);

        foreach (var item in data.AssessmentQuestions)
        {
            var order = int.Parse(item.QuestionID[1..]);

            if (!questionLookup.TryGetValue(order, out var question))
            {
                question = new AssessmentQuestion
                {
                    SortOrder = order
                };

                context.AssessmentQuestions.Add(question);
                questionLookup.Add(order, question);
            }

            question.Text = item.Question;
            question.IsActive = true;
        }

        await context.SaveChangesAsync(cancellationToken);

        var options = await context.QuestionOptions
            .ToListAsync(cancellationToken);

        var optionLookup = options.ToDictionary(
            option => (option.QuestionId, option.SortOrder));

        foreach (var item in data.AssessmentOptions)
        {
            var questionOrder = int.Parse(
                item.GetProperty("QuestionID").GetString()![1..]);

            var optionId = item.GetProperty("OptionID").GetString()!;
            var optionOrder = int.Parse(optionId.Split('_')[1][1..]);

            var question = questionLookup[questionOrder];
            var optionText = item.GetProperty("OptionText").GetString()!;

            var weightValues = tracks.Keys.Select(trackName =>
            {
                var value = item.GetProperty(trackName).GetInt32();
                return (TrackName: trackName, Weight: value);
            }).ToList();

            var isNeutral = weightValues.All(value => value.Weight == 0);
            var key = (question.Id, optionOrder);

            if (!optionLookup.TryGetValue(key, out var option))
            {
                option = new QuestionOption
                {
                    QuestionId = question.Id,
                    SortOrder = optionOrder
                };

                context.QuestionOptions.Add(option);
                optionLookup.Add(key, option);
            }

            option.Text = optionText;
            option.IsNeutral = isNeutral;
        }

        await context.SaveChangesAsync(cancellationToken);

        var weights = await context.OptionTrackWeights
            .ToListAsync(cancellationToken);

        var weightLookup = weights.ToDictionary(
            weight => (weight.QuestionOptionId, weight.TrackId));

        foreach (var item in data.AssessmentOptions)
        {
            var questionOrder = int.Parse(
                item.GetProperty("QuestionID").GetString()![1..]);

            var optionId = item.GetProperty("OptionID").GetString()!;
            var optionOrder = int.Parse(optionId.Split('_')[1][1..]);

            var question = questionLookup[questionOrder];
            var option = optionLookup[(question.Id, optionOrder)];

            foreach (var trackName in tracks.Keys)
            {
                var value = item.GetProperty(trackName).GetInt32();

                if (value <= 0)
                    continue;

                var track = tracks[trackName];
                var key = (option.Id, track.Id);

                if (!weightLookup.TryGetValue(key, out var weight))
                {
                    weight = new OptionTrackWeight
                    {
                        QuestionOptionId = option.Id,
                        TrackId = track.Id
                    };

                    context.OptionTrackWeights.Add(weight);
                    weightLookup.Add(key, weight);
                }

                weight.Weight = value;
            }
        }

        await context.SaveChangesAsync(cancellationToken);
    }

    private static string GetIconKey(string trackName)
    {
        return trackName switch
        {
            "Backend Development" => "code",
            "Frontend Development" => "monitor",
            "Full Stack Development" => "layers",
            "Mobile Development" => "smartphone",
            "Data Analysis" => "chart-line",
            "AI & Machine Learning" => "brain",
            "Cybersecurity" => "shield",
            "Cloud Computing" => "cloud",
            "DevOps Engineering" => "workflow",
            "System Administration" => "server",
            "UI/UX Design" => "palette",
            _ => "code"
        };
    }
}

internal sealed class CatalogSeedData
{
    public List<TrackSeed> Tracks { get; set; } = [];
    public List<SkillSeed> Skills { get; set; } = [];
    public List<TrackSkillSeed> TrackSkills { get; set; } = [];
    public List<RoadmapSeed> Roadmaps { get; set; } = [];
    public List<AssessmentQuestionSeed> AssessmentQuestions { get; set; } = [];
    public List<JsonElement> AssessmentOptions { get; set; } = [];
}

internal sealed class TrackSeed
{
    public string TrackName { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
}

internal sealed class SkillSeed
{
    public string SkillName { get; set; } = string.Empty;
    public string? Category { get; set; }
}

internal sealed class TrackSkillSeed
{
    public string TrackName { get; set; } = string.Empty;
    public string SkillName { get; set; } = string.Empty;
    public string TrackPriority { get; set; } = string.Empty;
    public string SuggestedLevelForTrack { get; set; } = string.Empty;
}

internal sealed class RoadmapSeed
{
    public string TrackName { get; set; } = string.Empty;
    public string Step { get; set; } = string.Empty;
    public string Phase { get; set; } = string.Empty;
    public string SkillsAndTopics { get; set; } = string.Empty;
    public string SuggestedLevel { get; set; } = string.Empty;
    public string PracticalOutcome { get; set; } = string.Empty;
}

internal sealed class AssessmentQuestionSeed
{
    public string QuestionID { get; set; } = string.Empty;
    public string Question { get; set; } = string.Empty;
}
