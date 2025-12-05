import imgFiveStars from "../assets/images/illustration-five-stars.webp";
import imgPlatforms from "../assets/images/illustration-multiple-platforms.webp";
import imgConsistentSchedule from "../assets/images/illustration-consistent-schedule.webp";
import imgSchedulePosts from "../assets/images/illustration-schedule-posts.webp";
import imgFollowers from "../assets/images/illustration-grow-followers.webp";
import imgAudienceGrowth from "../assets/images/illustration-audience-growth.webp";
import imgCreatePost from "../assets/images/illustration-create-post.webp";
import imgAIContent from "../assets/images/illustration-ai-content.webp";

function BentoContainer() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-[auto_80px_auto_auto] gap-8 max-w-340 m-12">
      <div className="panel md:col-start-2 md:col-span-2 flex flex-col justify-center content-end bg-primary-500">
        <h1 className="text-center mt-10">
          Social Media <span className="text-secondary-500">10x</span>
          <em> Faster </em>
          with AI
        </h1>
        <img
          className="w-50 self-center"
          src={imgFiveStars}
          alt="Five stars rating"
        />
        <p className="text-center text-white mb-10">
          Over 4,000 5-star reviews
        </p>
      </div>

      <div className="panel md:col-start-2 md:row-start-2 md:row-span-2 bg-white overflow-hidden">
        <img
          className="w-100 max-w-none"
          src={imgPlatforms}
          alt="Multiple Platforms"
        />
        <h2>Manage multiple accounts and platforms.</h2>
      </div>

      <div className="panel md:col-start-3 md:row-start-2 md:row-span-2 bg-secondary-500 h-80 overflow-hidden">
        <h2>Maintain a consistent posting schedule.</h2>
        <img
          className=""
          src={imgConsistentSchedule}
          alt="Consistent Schedule"
        />
      </div>

      <div className="panel md:col-start-4 md:row-span-3 overflow-hidden bg-primary-100">
        <h2>Schedule to social media.</h2>
        <img
          className="w-110 max-w-none"
          src={imgSchedulePosts}
          alt="Schedule Posts"
        />
        <p className="mt-4">
          Optimize post timings to publish content at the perfect time for your
          audience.
        </p>
      </div>

      <div className="panel md:col-start-3 md:row-start-4 md:col-span-2 flex flex-col md:flex-row bg-primary-500">
        <img
          className="w-2/3 md:w-full self-center mb-8 md:mb-0"
          src={imgFollowers}
          alt="Grow Followers"
        />
        <h2 className="text-white self-center">
          Grow followers with non-stop content.
        </h2>
      </div>

      <div className="panel md:col-start-2 md:row-start-4 bg-white">
        <h2>
          <span className="text-6xl">&gt;56%</span>
        </h2>
        <p>faster audience growth</p>
        <img
          className="mt-8 w-50"
          src={imgAudienceGrowth}
          alt="Audience Growth"
        />
      </div>

      <div className="panel md:col-start-1 md:row-start-1 md:row-span-2 mt-4 bg-secondary-100">
        <h2>
          Create and schedule content
          <span className="text-primary-500">
            <em> quicker.</em>
          </span>
        </h2>
        <img
          className="w-2/3 md:w-4/5 md:m-auto"
          src={imgCreatePost}
          alt="Create Post"
        />
      </div>

      <div className="panel md:col-start-1 md:row-start-3 md:row-span-2 flex flex-col justify-between bg-secondary-500">
        <h2>Write your content using AI.</h2>
        <img className="w-2/3 md:w-full" src={imgAIContent} alt="AI Content" />
      </div>
    </div>
  );
}

export default BentoContainer;
