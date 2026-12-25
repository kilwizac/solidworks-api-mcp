---
type: method
interface: IView
member: GetBreakOutSectionCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [drawings, ui]
---

# IView.GetBreakOutSectionCount

Gets the number of broken-out sections in this view.

## Signature

```csharp
System.Int32 GetBreakOutSectionCount()
```

## Return Value

Number of broken-out sections

## Remarks

Call this method before calling IView::IGetBreakOutSections to determine the size of the array for that method.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Get Broken-Out Section Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_VB.htm)
- [Get Broken-Out Section Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_VBNET.htm)
- [Get Broken-Out Section Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Broken_Out_Section_Feature_Data_Example_CSharp.htm)

## See Also

- `IView.GetBreakOutSections`
