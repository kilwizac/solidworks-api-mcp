---
type: method
interface: IDrawingDoc
member: InsertModelInPredefinedView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.InsertModelInPredefinedView

Inserts the model into the predefined drawing views in the active drawing sheet.

## Signature

```csharp
System.Boolean InsertModelInPredefinedView(System.String ModelName)
```

## Parameters

- `ModelName` (System.String): Name of the model to insert into the predefined drawing views in the active drawing sheet

## Return Value

True if the model is inserted, false if not

## Remarks

| If you... | Then... |
|---|---|
| Preselect drawing views | This method inserts the model in those predefined drawing views. |
| Do not preselect any drawing views | This method inserts the model in all predefined views in the drawing. |
| Specify an empty filename | SOLIDWORKS prompts the user for the desired model's filename. |
| Specify a filename | SOLIDWORKS inserts that model into the predefined drawing views, without displaying any dialogs. |

If the model is not already open, SOLIDWORKS attempts to open it hidden.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IDrawingDoc.ActivateView`
- `IDrawingDoc.CreateViewport3`
- `IDrawingDoc.GetFirstView`
- `IDrawingDoc.HideShowDrawingViews`
- `IDrawingDoc.IGetFirstView`
- `IDrawingDoc.SuppressView`
- `IDrawingDoc.UnsuppressView`
- `IDrawingDoc.ActiveDrawingView`
- `IDrawingDoc.IActiveDrawingView`
- `IDrawingDoc.ReplaceViewModel`
