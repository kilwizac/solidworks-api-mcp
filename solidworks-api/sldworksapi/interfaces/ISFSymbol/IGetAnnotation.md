---
type: method
interface: ISFSymbol
member: IGetAnnotation
returns: Annotation
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# ISFSymbol.IGetAnnotation

Gets the annotation for this surface finish symbol.

## Signature

```csharp
Annotation IGetAnnotation()
```

## Return Value

Annotation

## Remarks

This method gets the owning IAnnotation object, which is a higher-level object that contains methods that are general to all types of annotations.

## Availability

SOLIDWORKS 1999 and later

## See Also

- `ISFSymbol.GetAnnotation`
