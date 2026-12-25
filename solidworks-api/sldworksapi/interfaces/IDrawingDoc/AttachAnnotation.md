---
type: method
interface: IDrawingDoc
member: AttachAnnotation
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [core, dimensions, drawings, ui]
---

# IDrawingDoc.AttachAnnotation

Attaches an existing annotation to a drawing sheet or view.

## Signature

```csharp
System.Boolean AttachAnnotation(System.Int32 Option)
```

## Parameters

- `Option` (System.Int32): Annotation attachment option as defined in swAttachAnnotationOption_e

## Return Value

True if attachment is successful, false if not

## Remarks

To attach an annotation to a drawing view:
1. Multi-select the annotation and drawing view.
2. Call this method with Option set to swAttachAnnotationOption_e.swAttachAnnotationOption_View.

To attach an annotation to a drawing sheet:
1. Select the annotation.
2. Call this method with Option set to swAttachAnnotationOption_e.swAttachAnnotationOption_Sheet.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Attach Annotation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Attach_Annotation_Example_VB.htm)
- [Attach Annotation (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Attach_Annotation_Example_VBNET.htm)
- [Attach Annotation (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Attach_Annotation_Example_CSharp.htm)

## See Also

- `IDrawingDoc.InsertModelAnnotations3`
