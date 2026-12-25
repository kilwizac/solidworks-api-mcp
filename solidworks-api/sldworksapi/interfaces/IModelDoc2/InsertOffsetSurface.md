---
type: method
interface: IModelDoc2
member: InsertOffsetSurface
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertOffsetSurface

Inserts an offset surface.

## Signature

```csharp
void InsertOffsetSurface(System.Double Thickness, System.Boolean Reverse)
```

## Parameters

- `Thickness` (System.Double): Offset of surface from reference
- `Reverse` (System.Boolean): True to reverse the direction of the offset, false to not

## Remarks

Make the selections using IModelDocExtension::SelectByID2 before calling this method.

See the SOLIDWORKS Help for more information about what entities are valid for selection.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISurfaceOffsetFeatureData`
- `IBody2.CreateOffsetSurface`
- `IBody2.ICreateOffsetSurface`
- `IBody2.MakeOffset`
- `IModeler.CreateOffsetSurface`
- `IModeler.ICreateOffsetSurface`
- `ISurface.GetOffsetSurfParams2`
- `ISurface.IGetOffsetSurfParams2`
- `ISurface.IsOffset`
