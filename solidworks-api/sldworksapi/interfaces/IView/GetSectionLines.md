---
type: method
interface: IView
member: GetSectionLines
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings, ui]
---

# IView.GetSectionLines

Gets the section lines in the view.

## Signature

```csharp
System.Object GetSectionLines()
```

## Return Value

Array of section lines

## Remarks

This method returns the section lines regardless if the view is visible. If the view is hidden, the section lines are still returned.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Get Section View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_VB.htm)

## See Also

- `IView.EnumSectionLines`
- `IView.GetSection`
- `IView.GetSectionLineCount2`
- `IView.GetSectionLineInfo2`
- `IView.GetSectionLineStrings`
- `IView.IGetSection`
- `IView.IGetSectionLineInfo2`
- `IView.IGetSectionLines`
- `IView.IGetSectionLineStrings`
