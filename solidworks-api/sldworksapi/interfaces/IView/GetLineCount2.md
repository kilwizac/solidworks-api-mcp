---
type: method
interface: IView
member: GetLineCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, ui]
---

# IView.GetLineCount2

Gets the number of lines in this view with an option to include or exclude crosshatch lines.

## Signature

```csharp
System.Int32 GetLineCount2(System.Int16 CrossHatchOption)
```

## Parameters

- `CrossHatchOption` (System.Int16): Crosshatch option as defined in swCrossHatchFilter_e

## Return Value

Number of lines

## Remarks

Call this method before calling IView::IGetLines4 to get the size of the array for that method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Polylines Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Polylines_Information_Example_VB.htm)

## See Also

- `IView.GetLines4`
- `IView.IGetLines4`
