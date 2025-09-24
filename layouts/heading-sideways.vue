<template>
  <div class="slidev-layout heading-sideways bg-herbs-green">
    <div class="my-auto">
      <slot />
    </div>
  </div>
</template>

<style>
.heading-sideways {

  @apply text-herbs-light-yellow;

  h1 {
    transform: rotate(-90deg);
    transform-origin: right top;
    position: absolute;
    left: -41%;
    top: 10%;
    text-align: right;

    @apply !text-4xl !font-bold text-herbs-pink;
  }

  ul {
    @apply pl-10 pt-8;
  }
}
</style>
