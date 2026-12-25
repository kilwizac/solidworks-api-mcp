---
type: method
interface: IFrame
member: GetHWnd
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [ui]
---

# IFrame.GetHWnd

Obsolete. Superseded by IFrame::GetHWndx64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Gets the window handle for the main frame.

## Signature

```csharp
System.Int32 GetHWnd()
```

## Return Value

Window handle

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFrame.ShowModelWindow`
- `IFrame.ModelWindows`
- `IFrame.GetModelWindowCount`
- `IFrame.IGetModelWindows`
