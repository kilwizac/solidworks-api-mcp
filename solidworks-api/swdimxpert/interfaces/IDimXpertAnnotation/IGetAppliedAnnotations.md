---
type: method
interface: IDimXpertAnnotation
member: IGetAppliedAnnotations
returns: DimXpertAnnotation
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [dimensions]
---

# IDimXpertAnnotation.IGetAppliedAnnotations

Gets all of the annotations applied to this DimXpert annotation.

## Signature

```csharp
DimXpertAnnotation IGetAppliedAnnotations(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of applied annotations

## Return Value

- in-process, unmanaged C++: Pointer to an array of IDimXpertAnnotation
- VBA, VB.NET, C#, and C++/CLI: Not supported

## Remarks

See In-process Methods for details about this type of method.

Before calling this method, call IDimXpertAnnotation::GetAppliedAnnotationCount to get the value for the Count parameter.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
