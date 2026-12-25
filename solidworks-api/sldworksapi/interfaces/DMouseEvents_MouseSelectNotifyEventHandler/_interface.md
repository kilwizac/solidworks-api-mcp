---
type: event
interface: DMouseEvents_MouseSelectNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [selections]
---

# DMouseEvents_MouseSelectNotifyEventHandler

Fired when the user makes a selection in the model view using the mouse.

## Signature

```csharp
public delegate System.Int32 DMouseEvents_MouseSelectNotifyEventHandler(System.Int32 Ix, System.Int32 Iy, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `Ix` (System.Int32): x coordinate of the pointer in the window space
- `Iy` (System.Int32): y coordinate of the pointer in the window space
- `X` (System.Double): x coordinate of the pointer in world space
- `Y` (System.Double): y coordinate of the pointer in world space
- `Z` (System.Double): z coordinate of the pointer in world space

## Remarks

If developing a C++ application, use swMouseSelectNotify to register for this notification.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Run SOLIDWORKS Commands and Synthesize Mouse Events (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_SolidWorks_Commands_and_Synthesize_Mouse_Events_Example_CSharp.htm)
- [Run SOLIDWORKS Commands and Synthesize Mouse Events (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_SolidWorks_Commands_and_Synthesize_Mouse_Events_Example_VBNET.htm)
- [Run SOLIDWORKS Commands and Synthesize Mouse Events (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_SOLIDWORKS_Commands_and_Synthesize_Mouse_Events_Example_VB.htm)
