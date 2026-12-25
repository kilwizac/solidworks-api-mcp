---
type: event
interface: DPartDocEvents_ActiveDisplayStateChangePostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [parts]
---

# DPartDocEvents_ActiveDisplayStateChangePostNotifyEventHandler

Fired after the display state of a configuration is changed or after a configuration is changed.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_ActiveDisplayStateChangePostNotifyEventHandler(System.String DisplayStateName)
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

SOLIDWORKS 2010 FCS, Revision Number 17.0

## Examples

- [Fire Events When Display State Changes in Part Document (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_Display_State_Changes_in_Part_Document_Example_CSharp.htm)
- [Fire Events When Display State Changes in Part Document (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_Display_State_Changes_in_Part_Document_Example_VBNET.htm)
- [Fire Events When Display State Changes in Part Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_Display_State_Changes_in_Part_Document_Example_VB6.htm)
