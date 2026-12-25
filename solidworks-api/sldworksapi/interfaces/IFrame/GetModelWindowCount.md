---
type: method
interface: IFrame
member: GetModelWindowCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IFrame.GetModelWindowCount

Gets the number of child model windows for this frame.

## Signature

```csharp
System.Int32 GetModelWindowCount()
```

## Return Value

Number of child model windows for this frame

## Remarks

Call this method before calling IFrame::IGetModelWindows to get the size of the array.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IFrame.GetHWnd`
- `IFrame.GetHWndx64`
- `IFrame.RemoveMenu`
- `IFrame.RenameMenu`
- `IFrame.ShowModelWindow`
- `IFrame.ModelWindows`
