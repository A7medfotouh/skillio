
import { useState } from "react";
import { Link } from "react-router";
import "./Chooseyourtrack.css";

type TrackId = "web" | "mobile" | "ai" | "data" | "cyber";

const tracks: Record<
  TrackId,
  {
    name: string;
    subtitle: string;
    icon: string;
    description: string;
    route: string;
  }
> = {
  web: {
    name: "Web Development",
    subtitle: "تصميم وتطوير مواقع الويب",
    icon: "🌐",
    description:
      "أنت بتحب الإبداع وبناء واجهات المواقع، وبتستمتع إنك تشوف أفكارك بتتحول لحاجة حقيقية قدامك.",
    route: "/tracks",
  },
  mobile: {
    name: "Mobile Development",
    subtitle: "تطوير تطبيقات الموبايل",
    icon: "📱",
    description:
      "أنت مهتم ببناء تطبيقات يستخدمها الناس يوميًا، وبتحب تجربة تطوير منتجات تفاعلية للموبايل.",
    route: "/tracks",
  },
  ai: {
    name: "AI & Machine Learning",
    subtitle: "الذكاء الاصطناعي وتعلم الآلة",
    icon: "🤖",
    description:
      "أنت بتحب التكنولوجيا الذكية، وتجربة أفكار تخلي الكمبيوتر يتعلم ويحل مشكلات بطريقة ذكية.",
    route: "/tracks",
  },
  data: {
    name: "Data Science",
    subtitle: "تحليل البيانات واستخراج المعلومات",
    icon: "📊",
    description:
      "أنت بتحب الأرقام والتحليل واكتشاف الأنماط، وبتستمتع إنك تحول البيانات لمعلومات مفيدة.",
    route: "/tracks",
  },
  cyber: {
    name: "Cyber Security",
    subtitle: "الأمن السيبراني وحماية الأنظمة",
    icon: "🔐",
    description:
      "أنت بتحب التفكير التحليلي وحل الألغاز، وتهتم بفهم الأنظمة واكتشاف نقاط الضعف وحمايتها.",
    route: "/tracks",
  },
};

const questions = [
  {
    question: "إيه أكتر حاجة تحب تعملها وإنت بتستخدم اللابتوب؟",
    options: [
      { id: "a", text: "أصمم موقع شكله مميز وأشوف النتيجة قدامي", track: "web" },
      { id: "b", text: "أطور تطبيق موبايل بفكرة جديدة", track: "mobile" },
      { id: "c", text: "أجرب أخلي الكمبيوتر يتعلم ويتصرف بذكاء", track: "ai" },
      { id: "d", text: "أحلل أرقام وأكتشف منها معلومات جديدة", track: "data" },
      { id: "e", text: "أكتشف مشاكل الأمان وأفهم إزاي أحمي الأنظمة", track: "cyber" },
    ],
  },
  {
    question: "لو عندك فكرة مشروع وعايز تنفذها، هتختار تعمل إيه؟",
    options: [
      { id: "a", text: "موقع إلكتروني سهل وجذاب للناس", track: "web" },
      { id: "b", text: "تطبيق موبايل يقدم خدمة مفيدة", track: "mobile" },
      { id: "c", text: "نظام ذكي يقدر يتعلم من البيانات", track: "ai" },
      { id: "d", text: "Dashboard تعرض إحصائيات وتحليلات", track: "data" },
      { id: "e", text: "نظام يساعد على اكتشاف التهديدات الأمنية", track: "cyber" },
    ],
  },
  {
    question: "أنهي نوع من المشكلات بيحمسك أكتر لما تحاول تحلها؟",
    options: [
      { id: "a", text: "إزاي أخلي الموقع أسرع وأسهل في الاستخدام", track: "web" },
      { id: "b", text: "إزاي أخلي التطبيق يشتغل كويس على أجهزة مختلفة", track: "mobile" },
      { id: "c", text: "إزاي أخلي النظام يتوقع أو يتعلم من التجارب", track: "ai" },
      { id: "d", text: "إزاي أكتشف سبب التغيرات في الأرقام", track: "data" },
      { id: "e", text: "إزاي أكتشف ثغرة وأمنع استغلالها", track: "cyber" },
    ],
  },
  {
    question: "أنهي نتيجة هتكون أكتر حاجة مبسوط إنك حققتها؟",
    options: [
      { id: "a", text: "موقع كامل بتصميم وتنظيم من شغلي", track: "web" },
      { id: "b", text: "تطبيق شغال على الموبايل والناس تقدر تستخدمه", track: "mobile" },
      { id: "c", text: "نموذج ذكي يقدر يتعرف على أنماط ويتعلم منها", track: "ai" },
      { id: "d", text: "تحليل يطلع بنتائج وتوقعات مفيدة", track: "data" },
      { id: "e", text: "نظام مؤمن ضد المخاطر والهجمات الإلكترونية", track: "cyber" },
    ],
  },
  {
    question: "لما تتعلم حاجة جديدة، أنهي طريقة بتشد انتباهك؟",
    options: [
      { id: "a", text: "أشوف التصميم وأبدأ أغير فيه وأجرب", track: "web" },
      { id: "b", text: "أبني تطبيق صغير وأجربه على الموبايل", track: "mobile" },
      { id: "c", text: "أجرب خوارزمية وأشوف هتتعلم إزاي", track: "ai" },
      { id: "d", text: "أشتغل على Dataset وأطلع منها نتائج", track: "data" },
      { id: "e", text: "أفهم طريقة عمل الأنظمة وأتعلم أحميها", track: "cyber" },
    ],
  },
  {
    question: "أنهي موضوع ممكن تقضي وقت طويل في استكشافه؟",
    options: [
      { id: "a", text: "تصميم المواقع وتجربة المستخدم", track: "web" },
      { id: "b", text: "تطبيقات الموبايل وخصائصها", track: "mobile" },
      { id: "c", text: "الذكاء الاصطناعي والأنظمة الذكية", track: "ai" },
      { id: "d", text: "الإحصاء والبيانات والتوقعات", track: "data" },
      { id: "e", text: "الشبكات وأمن المعلومات", track: "cyber" },
    ],
  },
  {
    question: "لو اشتغلت ضمن فريق، أنهي مهمة هتفضل تتولاها؟",
    options: [
      { id: "a", text: "بناء شكل الموقع والصفحات والتفاعل", track: "web" },
      { id: "b", text: "تنفيذ تطبيق الموبايل وربطه بالخدمات", track: "mobile" },
      { id: "c", text: "تطوير الخصائص الذكية في المشروع", track: "ai" },
      { id: "d", text: "تحليل النتائج ومساعدة الفريق بالبيانات", track: "data" },
      { id: "e", text: "مراجعة الأمان وحماية المشروع", track: "cyber" },
    ],
  },
];

function ChooseYourTrack() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / questions.length) * 100;

  const handleAnswer = (optionId: string) => {
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion]: optionId,
    }));
  };

  const handleNext = () => {
    if (!answers[currentQuestion]) return;

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
    } else {
      setShowResult(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
    }
  };

  const calculateResults = () => {
    const scores: Record<TrackId, number> = {
      web: 0,
      mobile: 0,
      ai: 0,
      data: 0,
      cyber: 0,
    };

    questions.forEach((question, index) => {
      const selectedOption = question.options.find(
        (option) => option.id === answers[index]
      );

      if (selectedOption) {
        scores[selectedOption.track as TrackId] += 2;
      }
    });

    return (Object.entries(scores) as [TrackId, number][])
      .map(([id, score]) => ({
        id,
        score,
        percentage: Math.round(
          (score / (questions.length * 2)) * 100
        ),
      }))
      .sort((a, b) => b.score - a.score);
  };

  const results = calculateResults();
  const bestMatch = results[0];

  const resetQuiz = () => {
    setAnswers({});
    setShowResult(false);
    setCurrentQuestion(0);
  };

  return (
    <div className="choose-track-page">
      <main className="choose-track-main">
        {!showResult ? (
          <div className="quiz-card">

            <div className="quiz-header">
              <span className="quiz-badge">
                SKILLIO CAREER FINDER
              </span>

              <h1>
                اكتشف التراك <span>المناسب ليك</span>
              </h1>

              <p>
                جاوب على الأسئلة دي بصراحة، وسيب علينا نساعدك تكتشف
                المجال الأقرب لاهتماماتك.
              </p>
            </div>

            <div className="quiz-progress">
              <div className="progress-info">
                <span>تقدمك في الاختبار</span>

                <span>
                  {answeredCount} / {questions.length}
                </span>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="questions-list">
              <section
                className="quiz-question"
                key={currentQuestion}
              >
                <div className="question-heading">
                  <span className="question-number">
                    {String(currentQuestion + 1).padStart(2, "0")}
                  </span>

                  <h2>
                    {questions[currentQuestion].question}
                  </h2>
                </div>

                <div className="quiz-options">
                  {questions[currentQuestion].options.map((option) => (
                    <button
                      type="button"
                      key={option.id}
                      className={`quiz-option ${
                        answers[currentQuestion] === option.id
                          ? "selected"
                          : ""
                      }`}
                      onClick={() => handleAnswer(option.id)}
                    >
                      <span className="option-radio">
                        {answers[currentQuestion] === option.id && (
                          <span className="option-radio-dot" />
                        )}
                      </span>

                      <span>{option.text}</span>
                    </button>
                  ))}
                </div>
              </section>
            </div>

            <div className="quiz-navigation">

              <button
                type="button"
                className="quiz-reset"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
              >
                السابق
              </button>

              <button
                type="button"
                className="quiz-submit"
                disabled={!answers[currentQuestion]}
                onClick={handleNext}
              >
                {currentQuestion === questions.length - 1
                  ? "عرض نتيجتك"
                  : "التالي"}

                <span>↗</span>
              </button>

            </div>

            {!answers[currentQuestion] && (
              <p className="quiz-hint">
                اختار إجابة عشان تقدر تنتقل للسؤال التالي.
              </p>
            )}

          </div>
        ) : (
          <div className="quiz-result-card">

            <span className="quiz-badge">
              YOUR SKILLIO MATCH
            </span>

            <div className="result-icon">
              {tracks[bestMatch.id].icon}
            </div>

            <h1>
              التراك الأقرب <span>ليك هو...</span>
            </h1>

            <h2>{tracks[bestMatch.id].name}</h2>

            <p className="result-subtitle">
              {tracks[bestMatch.id].subtitle}
            </p>

            <div className="match-score">
              <strong>{bestMatch.percentage}%</strong>
              <span>Match</span>
            </div>

            <p className="result-description">
              {tracks[bestMatch.id].description}
            </p>

            <div className="all-matches">
              <h3>نسب توافقك مع باقي التراكات</h3>

              {results.map((result) => (
                <div className="match-row" key={result.id}>
                  <div className="match-row-info">
                    <span>
                      {tracks[result.id].icon}{" "}
                      {tracks[result.id].name}
                    </span>

                    <strong>{result.percentage}%</strong>
                  </div>

                  <div className="match-bar">
                    <div
                      className="match-bar-fill"
                      style={{
                        width: `${result.percentage}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="result-actions">
              <Link
                to={tracks[bestMatch.id].route}
                className="quiz-submit"
              >
                استكشف التراكات
                <span>↗</span>
              </Link>

              <button
                type="button"
                className="quiz-reset"
                onClick={resetQuiz}
              >
                أعد الاختبار
              </button>
            </div>

          </div>
        )}
      </main>
    </div>
  );
}

export default ChooseYourTrack;
