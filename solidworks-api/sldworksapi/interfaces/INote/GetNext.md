---
type: method
interface: INote
member: GetNext
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# INote.GetNext

Gets the next note in drawing view.

## Signature

```csharp
System.Object GetNext()
```

## Return Value

Next note

## Remarks

The sheet must be visible. See ISheet::SheetFormatVisible.

## Examples

- [Change Note Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Note_Text_Example_VB.htm)
- [Get All Notes in Drawing Template (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Notes_in_Drawing_Template_Example_VB.htm)

## See Also

- `INote.IGetNext`
- `IView.GetFirstNote`
- `IView.IGetFirstNote`
