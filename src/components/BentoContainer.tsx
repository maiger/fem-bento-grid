function BentoContainer() {
  return (
    <div className="grid grid-cols-4 grid-rows-4 gap-8 w-360 h-240 m-12">
      <div className="panel col-start-2 col-span-2 bg-primary-500">
        <h1>
          Social Media <span>10x</span> Faster with AI
        </h1>
        <img
          src="/src/assets/images/illustration-five-stars.webp"
          alt="Five stars rating"
        />
        <p>Over 4,000 5-star reviews</p>
      </div>

      <div className="panel col-start-2 row-start-2 row-span-2 bg-white">
        <img
          src="/src/assets/images/illustration-multiple-platforms.webp"
          alt=""
        />
        <h2>Manage multiple accounts and platforms.</h2>
      </div>

      <div className="panel col-start-3 row-start-2 row-span-2 bg-secondary-500">
        <h2>Maintain a consistent posting schedule.</h2>
        <img
          src="/src/assets/images/illustration-consistent-schedule.webp"
          alt=""
        />
      </div>

      <div className="panel col-start-4 row-span-3 bg-primary-100">
        <h2>Schedule to social media.</h2>
        <img src="/src/assets/images/illustration-schedule-posts.webp" alt="" />
        <p>
          Optimize post timings to publish content at the perfect time for your
          audience.
        </p>
      </div>

      <div className="panel col-start-3 row-start-4 col-span-2 bg-primary-500">
        <img src="/src/assets/images/illustration-grow-followers.webp" alt="" />
        <h2>Grow followers with non-stop content.</h2>
      </div>

      <div className="panel col-start-2 row-start-4 bg-white">
        <h2>&gt;56%</h2>
        <p>faster audience growth</p>
        <img
          src="/src/assets/images/illustration-audience-growth.webp"
          alt=""
        />
      </div>

      <div className="panel col-start-1 row-start-1 row-span-2 bg-secondary-100">
        <h2>
          Create and schedule content <span>quicker.</span>
        </h2>
        <img src="/src/assets/images/illustration-create-post.webp" alt="" />
      </div>

      <div className="panel col-start-1 row-start-3 row-span-2 bg-secondary-500">
        <h2>Write your content using AI.</h2>
        <img src="/src/assets/images/illustration-ai-content.webp" alt="" />
      </div>
    </div>
  );
}

export default BentoContainer;
