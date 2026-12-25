---
type: method
interface: IAnnotation
member: CanShowInAnnotationView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP1
categories: [dimensions, ui]
---

# IAnnotation.CanShowInAnnotationView

Gets whether this annotation can be shown in the specified annotation view.

## Signature

```csharp
System.Boolean CanShowInAnnotationView(System.String AnnotationViewName)
```

## Parameters

- `AnnotationViewName` (System.String): Name of annotation view in which to show this annotation (see Remarks)

## Return Value

True if this annotation can be shown in the specified annotation view, false if not

## Remarks

Use IFeature::Name to get the name of the annotation view. See the examples for details.

## Availability

SOLIDWORKS 2015 SP1, Revision Number 23.1

## Examples

- [Get Where Annotations Can Be Shown (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Where_Annotations_Can_Be_Shown_Example_CSharp.htm)
- [Get Where Annotations Can Be Shown (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Where_Annotations_Can_Be_Shown_Example_VBNET.htm)
- [Get Where Annotations Can Be Shown (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Where_Annotations_Can_Be_Shown_Example_VB.htm)

## See Also

- `IAnnotation.CanShowInMultipleAnnotationViews`
- `IAnnotationView.Hide`
- `IAnnotationView.IsShown`
- `IAnnotationView.Show`
