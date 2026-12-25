---
type: event
interface: DMouseEvents_MouseLBtnDownNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# DMouseEvents_MouseLBtnDownNotifyEventHandler

Fired when the left-mouse button is pressed down.

## Signature

```csharp
public delegate System.Int32 DMouseEvents_MouseLBtnDownNotifyEventHandler(System.Int32 X, System.Int32 Y, System.Int32 WParam)
```

## Parameters

- `X` (System.Int32): x coordinate of the pointer in the window space
- `Y` (System.Int32): y coordinate of the pointer in the window space
- `WParam` (System.Int32): Data about the state of the keyboard at the time the event was sent; see MSDN for details on how to decode this data

## Remarks

If developing a C++ application, use swMouseLBtnDownNotify to register for this notification.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Run SOLIDWORKS Commands and Synthesize Mouse Events (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_SolidWorks_Commands_and_Synthesize_Mouse_Events_Example_CSharp.htm)
- [Run SOLIDWORKS Commands and Synthesize Mouse Events (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_SolidWorks_Commands_and_Synthesize_Mouse_Events_Example_VBNET.htm)
- [Run SOLIDWORKS Commands and Synthesize Mouse Events (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_SOLIDWORKS_Commands_and_Synthesize_Mouse_Events_Example_VB.htm)
