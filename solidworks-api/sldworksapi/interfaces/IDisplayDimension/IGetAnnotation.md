---
type: method
interface: IDisplayDimension
member: IGetAnnotation
returns: Annotation
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IDisplayDimension.IGetAnnotation

Gets the IAnnotation object for this specific annotation.

## Signature

```csharp
Annotation IGetAnnotation()
```

## Return Value

Pointer to the IAnnotation object

## Remarks

The IAnnotation object is a higher-level object that contains methods that are general to all types of annotations.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IDisplayDimension.GetAnnotation`
