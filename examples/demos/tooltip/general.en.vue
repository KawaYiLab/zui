<template>
  <div class="box">
    <div class="top">
      <z-tooltip content="Bottom Left Prompt Text" placement="bottom-left">
        <z-button>BL</z-button>
      </z-tooltip>
      <z-tooltip content="Bottom Prompt Text" placement="bottom">
        <z-button>Bottom</z-button>
      </z-tooltip>
      <z-tooltip content="Bottom Right Prompt Text" placement="bottom-right">
        <z-button>BR</z-button>
      </z-tooltip>
    </div>
    <div class="left">
      <z-tooltip content="Right Top Prompt Text" placement="right-top">
        <z-button>RT</z-button>
      </z-tooltip>
      <z-tooltip content="Right Prompt Text" placement="right">
        <z-button>Right</z-button>
      </z-tooltip>
      <z-tooltip content="Right Bottom Prompt Text" placement="right-bottom">
        <z-button>RB</z-button>
      </z-tooltip>
    </div>
    <div class="right">
      <z-tooltip content="Left Top Prompt Text" placement="left-top">
        <z-button>LT</z-button>
      </z-tooltip>
      <z-tooltip content="Left Prompt Text" placement="left">
        <z-button>Left</z-button>
      </z-tooltip>
      <z-tooltip content="Left Bottom Prompt Text" placement="left-bottom">
        <z-button>LB</z-button>
      </z-tooltip>
    </div>
    <div class="bottom">
      <z-tooltip content="Top Left Prompt Text" placement="top-left">
        <z-button>TL</z-button>
      </z-tooltip>
      <z-tooltip content="Top Prompt Text" placement="top">
        <z-button>Top</z-button>
      </z-tooltip>
      <z-tooltip content="Top Right Prompt Text" placement="top-right">
        <z-button>TR</z-button>
      </z-tooltip>
    </div>
  </div>
</template>

<style scoped>
.box {
  width: fit-content;
}
.top,
.bottom {
  display: flex;
  justify-content: center;
  padding: 0 100px;
  clear: both;
}
.left,
.right {
  display: flex;
  flex-direction: column;
  width: 90px;
}
.left {
  float: left;
  align-items: flex-end;
}
.right {
  float: right;
}
.left .z-tooltip,
.right .z-tooltip {
  margin: 5px 0;
}
</style>
