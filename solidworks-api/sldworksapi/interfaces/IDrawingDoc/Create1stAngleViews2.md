---
type: method
interface: IDrawingDoc
member: Create1stAngleViews2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999 SP1
categories: [core, drawings, ui]
---

# IDrawingDoc.Create1stAngleViews2

Creates standard three orthographic views (first angle projection) for the specified model.

## Signature

```csharp
System.Boolean Create1stAngleViews2(System.String ModelName)
```

## Parameters

- `ModelName` (System.String): Name of the document from which to create views

## Return Value

True if successful, false if not

## Remarks

The views honor the automatic scaling behavior as specified in the document setting.

## Availability

SOLIDWORKS 99 SP01, datecode 1999229

## See Also

- `IDrawingDoc.Create3rdAngleViews2`
- `IDrawingDoc.CreateAuxiliaryViewAt2`
- `IDrawingDoc.CreateDetailViewAt4`
- `IDrawingDoc.CreateDrawViewFromModelView2`
- `IDrawingDoc.CreateSectionView`
- `IDrawingDoc.CreateSectionViewAt4`
- `IDrawingDoc.CreateViewport3`
- `IDrawingDoc.ICreateAuxiliaryViewAt2`
- `IDrawingDoc.ICreateSectionViewAt4`
