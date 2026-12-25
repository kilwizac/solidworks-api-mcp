---
type: method
interface: IDrawingDoc
member: GetViewCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.GetViewCount

Gets all of the number of all of views, including the number of sheets, in this drawing document.

## Signature

```csharp
System.Int32 GetViewCount()
```

## Return Value

Number of views, including the number of sheets, in this drawing document (see Remarks)

## Remarks

For example, when:

| Number of sheets in drawing document | = 2 |
|---|---|
| Number of views on Sheet1 | = 6 |
| Number of views on Sheet2 | = 2 |
| Return value | = 10 |

The active sheet might not be the first sheet in the return value.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Views and Notes (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Views_and_Notes_Example_VB.htm)

## See Also

- `IDrawingDoc.GetViews`
- `IDrawingDoc.GetFirstView`
- `IDrawingDoc.IGetFirstView`
- `ISheet.GetViews`
- `IView.GetNextView`
- `IView.IGetNextView`
