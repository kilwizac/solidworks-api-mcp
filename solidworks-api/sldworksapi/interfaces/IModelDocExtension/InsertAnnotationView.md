---
type: method
interface: IModelDocExtension
member: InsertAnnotationView
returns: AnnotationView
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, dimensions, ui]
---

# IModelDocExtension.InsertAnnotationView

Inserts an annotation view in this part or assembly document.

## Signature

```csharp
AnnotationView InsertAnnotationView(System.Int32 AnnotationViewingDirection, System.Object DirectionReference, System.Boolean FlipDirection, System.Object HorizontalDirectionReference, System.Int32 AngleMadeWithHorizontal)
```

## Parameters

- `AnnotationViewingDirection` (System.Int32): Defined by either any swStandardViews_e enumerator or 0 for selection
- `DirectionReference` (System.Object): If 0 specified for AnnotationViewingDirection, then specifiy a face or plane to define the direction of the annotation view
- `FlipDirection` (System.Boolean): True to flip the annotation view in the opposite direction, false to not
- `HorizontalDirectionReference` (System.Object): An edge, sketch, or face
- `AngleMadeWithHorizontal` (System.Int32): Angle (in degrees) with the specified HorizontalDirectionReference

## Return Value

Newly inserted annotation view

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Example on the help page of IModelDocExtension.InsertAnnotationView](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IModelDocExtension~InsertAnnotationView.html)
