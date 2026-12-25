---
type: method
interface: INote
member: IGetAnnotation
returns: Annotation
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# INote.IGetAnnotation

Gets the annotation for this specific note.

## Signature

```csharp
Annotation IGetAnnotation()
```

## Return Value

Annotation

## Remarks

This method obtains the owning IAnnotation object for this INote object. The IAnnotation object is a higher-level object that contains methods that are general to all types of annotations.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `INote.GetAnnotation`
