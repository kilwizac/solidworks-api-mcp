---
type: method
interface: ISFSymbol
member: GetAnnotation
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# ISFSymbol.GetAnnotation

Gets the annotation for this surface finish symbol.

## Signature

```csharp
System.Object GetAnnotation()
```

## Return Value

Annotation

## Remarks

This method gets the owning IAnnotation object, which is a higher-level object that contains methods that are general to all types of annotations.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get Annotation Object (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_VB.htm)
- [Get Annotation Object (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_VBNET.htm)
- [Get Annotation Object (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_CSharp.htm)

## See Also

- `ISFSymbol.IGetAnnotation`
