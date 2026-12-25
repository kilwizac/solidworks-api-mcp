---
type: event
interface: DAssemblyDocEvents_ActiveDisplayStateChangePostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP2
categories: [assemblies]
---

# DAssemblyDocEvents_ActiveDisplayStateChangePostNotifyEventHandler

Fired after the display state of a configuration is changed or after a configuration is changed.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_ActiveDisplayStateChangePostNotifyEventHandler(System.String DisplayStateName)
```

## Parameters

- `DisplayStateName` (System.String): Name of the active display state

## Remarks

When changing configurations, the following events are fired in this order:
- ActiveConfigChangeNotify
- ActiveDisplayStateChangePreNotify
- ActiveConfigChangePostNotify
- ActiveDisplayStateChangePostNotify

When changing the display state of a configuration, only ActiveDisplayStateChangePreNotify and ActiveDisplayStateChangePostNotify are fired.

This event is fired even when configurations and display states are not linked; however, the initial and final display states will be the same.

## Availability

SOLIDWORKS 2009 SP2, Revision Number 17.2

## Examples

- [Fire Events When Display State Changes (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_Display_State_Changes_Example_CSharp.htm)
- [Fire Events When Display State Changes (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_Display_State_Changes_Example_VBNET.htm)
- [Fire Events When Display State Changes (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_Display_State_Changes_Example_VB.htm)
