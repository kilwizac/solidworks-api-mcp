---
type: event
interface: DAssemblyDocEvents_DragStateChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_DragStateChangeNotifyEventHandler

Fired when starting or stopping the dragging of an Instant3D manipulator.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_DragStateChangeNotifyEventHandler(System.Boolean State)
```

## Parameters

- `State` (System.Boolean): True if dragging of the Instant3D manipulator has started, false if dragging of the Instant3D manipulator has stopped

## Remarks

If developing a C++ application, use swAssemblyDragStateChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Fire Events When Dragging Instant3D Manipulator in an Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_Dragging_Instant3D_Manipulator_in_an_Assembly_Example_CSharp.htm)
- [Fire Events When Dragging Instant3D Manipulator in an Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_Dragging_Instant3D_Manipulator_in_an_Assembly_Example_VBNET.htm)
- [Fire Events When Dragging Instant3D Manipulator in an Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_When_Dragging_Instant3D_Manipulator_in_an_Assembly_Example_VB.htm)
