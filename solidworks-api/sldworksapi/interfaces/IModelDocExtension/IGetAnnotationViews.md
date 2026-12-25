---
type: method
interface: IModelDocExtension
member: IGetAnnotationViews
returns: AnnotationView
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, dimensions, ui]
---

# IModelDocExtension.IGetAnnotationViews

Gets the annotation views in this part or assembly document.

## Signature

```csharp
AnnotationView IGetAnnotationViews(System.Int32 AnnotationViewCount)
```

## Parameters

- `AnnotationViewCount` (System.Int32): Number of annotation views in this part or assembly document

## Return Value

- in-process, unmanaged C++: Pointer to an array of annotation views

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IModelDocExtension::AnnotationViewCount to get the value of AnnotationViewCount.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IModelDocExtension.AnnotationViews`
