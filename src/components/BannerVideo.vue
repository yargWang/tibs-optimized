<script setup></script>
<template>
  <div
    class="home-plate absolute top-0 right-0 h-[800px] overflow-hidden sm:h-[800px] sm:w-full md:top-[85px] md:right-5 md:h-[58%] md:w-[74%] lg:right-7 lg:h-[65%] lg:w-[76%] xl:right-8 xl:h-[70%] xl:w-[79%] 2xl:right-10 2xl:h-[77%] 2xl:w-[78%]"
  >
    <video
      class="h-full w-full scale-105 object-cover sm:h-[800px]"
      autoplay
      muted
      loop
      playsinline
      preload="metadata"
    >
      <source src="/video/video.mp4" type="video/mp4" />
    </video>
  </div>
</template>
<style scoped>
.home-plate {
  clip-path: polygon(0% 0%, 100% 0%, 100% 90%, 50% 100%, 0% 90%);
}

@media (min-width: 640px) {
  .home-plate {
    clip-path: polygon(0% 0%, 100% 0%, 100% 85%, 50% 100%, 0% 85%);
  }
}

@media (min-width: 768px) {
  .home-plate {
    clip-path: polygon(0% 0%, 100% 0%, 100% 75%, 50% 100%, 0% 75%);
  }
}

@media (min-width: 1024px) {
  .home-plate {
    clip-path: polygon(0% 0%, 100% 0%, 100% 70%, 50% 100%, 0% 70%);
  }
}
</style>
