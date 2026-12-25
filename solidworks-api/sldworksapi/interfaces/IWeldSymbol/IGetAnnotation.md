---
type: method
interface: IWeldSymbol
member: IGetAnnotation
returns: Annotation
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IWeldSymbol.IGetAnnotation

Gets the annotation for this weld symbol.

## Signature

```csharp
Annotation IGetAnnotation()
```

## Return Value

Annotation

## Remarks

This method obtains the owning IAnnotation object, which is a higher-level object that contains methods that are general to all types of annotations.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IWeldSymbol.GetAnnotation`
