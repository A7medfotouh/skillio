namespace Skillio.Data.Entities;

public class OptionTrackWeight
{
    public int QuestionOptionId { get; set; }
    public int TrackId { get; set; }
    public int Weight { get; set; }

    public QuestionOption QuestionOption { get; set; } = null!;
    public Track Track { get; set; } = null!;
}
