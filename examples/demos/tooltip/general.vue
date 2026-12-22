<template>
  <div class="box">
    <div class="top">
      <z-tooltip content="bottom-left 文字提示内容" placement="bottom-left">
        <z-button>下左</z-button>
      </z-tooltip>
      <z-tooltip content="bottom 文字提示内容" placement="bottom">
        <z-button>下方</z-button>
      </z-tooltip>
      <z-tooltip content="bottom-right 文字提示内容" placement="bottom-right">
        <z-button>下右</z-button>
      </z-tooltip>
    </div>
    <div class="left">
      <z-tooltip content="right-top 文字提示内容" placement="right-top">
        <z-button>右上</z-button>
      </z-tooltip>
      <z-tooltip content="right 文字提示内容" placement="right">
        <z-button>右方</z-button>
      </z-tooltip>
      <z-tooltip content="right-bottom 文字提示内容" placement="right-bottom">
        <z-button>右下</z-button>
      </z-tooltip>
    </div>
    <div class="right">
      <z-tooltip content="left-top 文字提示内容" placement="left-top">
        <z-button>左上</z-button>
      </z-tooltip>
      <z-tooltip content="left 文字提示内容" placement="left">
        <z-button>左方</z-button>
      </z-tooltip>
      <z-tooltip content="left-bottom 文字提示内容" placement="left-bottom">
        <z-button>左下</z-button>
      </z-tooltip>
    </div>
    <div class="bottom">
      <z-tooltip content="top-left 文字提示内容" placement="top-left">
        <z-button>上左</z-button>
      </z-tooltip>
      <z-tooltip content="top 文字提示内容" placement="top">
        <z-button>上方</z-button>
      </z-tooltip>
      <z-tooltip content="top-right 文字提示内容" placement="top-right">
        <z-button>上右</z-button>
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
