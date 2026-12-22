<template>
  <div>
    <z-badge :value="5" type="primary">
      <z-button>主要徽标</z-button>
    </z-badge>
    <z-badge :value="5" type="success">
      <z-button>成功徽标</z-button>
    </z-badge>
    <z-badge :value="5" type="warning">
      <z-button>警告徽标</z-button>
    </z-badge>
    <z-badge :value="5" type="ether">
      <z-button>以太徽标</z-button>
    </z-badge>
    <z-badge :value="5" type="ice">
      <z-button>冰系徽标</z-button>
    </z-badge>
  </div>
  <div>
    <z-badge is-dot type="primary">
      <z-button>主要徽标</z-button>
    </z-badge>
    <z-badge is-dot type="success">
      <z-button>成功徽标</z-button>
    </z-badge>
    <z-badge is-dot type="warning">
      <z-button>警告徽标</z-button>
    </z-badge>
    <z-badge is-dot type="ether">
      <z-button>以太徽标</z-button>
    </z-badge>
    <z-badge is-dot type="ice">
      <z-button>冰系徽标</z-button>
    </z-badge>
  </div>
</template>

<style scoped>
.z-badge + .z-badge {
  margin-left: 40px;
}
</style>
