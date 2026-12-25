---
type: method
interface: ICThread
member: IGetAnnotation
returns: Annotation
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# ICThread.IGetAnnotation

Gets the annotation for this cosmetic thread.

## Signature

```csharp
Annotation IGetAnnotation()
```

## Return Value

Pointer to the IAnnotation object

## Remarks

This method gets the owning IAnnotation object for this cosmetic thread. The IAnnotation object is a higher-level object that contains methods and properties that apply to all types of annotations.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `ICThread.GetAnnotation`
- `IAnnotation.GetNext3`
- `IModelDocExtension.GetAnnotations`
- `IView.GetAnnotations`
- `IView.GetFirstAnnotation3`
- `IView.IGetAnnotations`
