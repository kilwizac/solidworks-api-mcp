---
type: method
interface: IDatumOrigin
member: GetAnnotation
returns: Annotation
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# IDatumOrigin.GetAnnotation

Gets the IAnnotation object for this datum origin.

## Signature

```csharp
Annotation GetAnnotation()
```

## Return Value

Pointer to the IAnnotation object for this annotation

## Remarks

The IAnnotation object is a higher-level object that contains methods that apply to all types of annotations.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Annotation Object (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_VB.htm)
- [Get Annotation Object (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_VBNET.htm)
- [Get Annotation Object (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_CSharp.htm)
