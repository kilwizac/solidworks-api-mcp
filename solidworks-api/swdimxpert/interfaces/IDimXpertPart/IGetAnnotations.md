---
type: method
interface: IDimXpertPart
member: IGetAnnotations
returns: DimXpertAnnotation
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [dimensions, parts]
---

# IDimXpertPart.IGetAnnotations

Gets all of the DimXpert annotations in the model.

## Signature

```csharp
DimXpertAnnotation IGetAnnotations(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of DimXpert annotations

## Return Value

- in-process, unmanaged C++: Pointer to an array of IDimXpertAnnotation
- VBA, VB.NET, C#, and C++/CLI: Not supported

## Remarks

See In-process Methods for details about this type of method.

Before calling this method, call IDimXpertPart::GetAnnotationCount to get the value for the Count parameter.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
