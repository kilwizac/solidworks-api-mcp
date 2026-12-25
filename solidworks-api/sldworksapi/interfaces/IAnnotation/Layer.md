---
type: property
interface: IAnnotation
member: Layer
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
readonly: false
---

# IAnnotation.Layer

Gets or sets the layer used by this annotation. Layers are supported only in SOLIDWORKS
drawings.

## Signature

```csharp
System.String Layer {get; set;}
```

## Return Value

Name of the layer used for this annotation

## Remarks

In Drawing documents, annotations can be created on a specific layer. This property allows you to get or set the layer used by this annotation. You can also set an annotation to not be on any layer by specifying "" for theLayer.

NOTE: The return value might be an empty string because an old document might not contain layers. This also occurs if annotations have been generated in a new document that does not have layers defined.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Insert Autoballoons (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Autoballoons_Example_VB_AutoBalloon2_VB.htm)
