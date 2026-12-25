---
type: method
interface: IFrame
member: IGetModelWindows
returns: ModelWindow
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IFrame.IGetModelWindows

Gets the child model windows for this frame.

## Signature

```csharp
ModelWindow IGetModelWindows(System.Int32 ModelWindowCount)
```

## Parameters

- `ModelWindowCount` (System.Int32): Number of child windows for this frame

## Return Value

- in-process, unmanaged C++: Pointer to an array of model windows

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IFrame::GetModelWindowCount before calling this method to get the size of the array.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IFrame.GetHWnd`
- `IFrame.GetHWndx64`
- `IFrame.ShowModelWindow`
- `IFrame.ModelWindows`
