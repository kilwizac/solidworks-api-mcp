---
type: method
interface: IDatumTag
member: IGetAnnotation
returns: Annotation
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IDatumTag.IGetAnnotation

Gets the IAnnotation object for this datum feature symbol annotation.

## Signature

```csharp
Annotation IGetAnnotation()
```

## Return Value

Pointer to the IAnnotation object

## Remarks

The IAnnotation object is a higher-level object that contains methods that apply to all types of annotations.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IDatumTag.GetAnnotation`
