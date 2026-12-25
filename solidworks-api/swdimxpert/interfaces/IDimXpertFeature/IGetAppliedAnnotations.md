---
type: method
interface: IDimXpertFeature
member: IGetAppliedAnnotations
returns: DimXpertAnnotation
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [dimensions, features]
---

# IDimXpertFeature.IGetAppliedAnnotations

Gets all of the annotations applied to this DimXpert feature.

## Signature

```csharp
DimXpertAnnotation IGetAppliedAnnotations(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of annotations applied to this DimXpert feature

## Return Value

- in-process, unmanaged C++: Pointer to an array of IDimXpertAnnotation
- VBA, VB.NET, C#, and C++/CLI: Not supported

## Remarks

See In-process Methods for details about this type of method.

Before calling this method, call IDimXpertFeature::GetAppliedAnnotationCount to get the value for the Count parameter.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
