---
type: method
interface: IDimXpertFeature
member: IGetFaces
returns: System.Object
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features, geometry]
---

# IDimXpertFeature.IGetFaces

Gets the SOLIDWORKS faces in this DimXpert feature.

## Signature

```csharp
System.Object IGetFaces(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of faces on this DimXpert feature

## Return Value

- in-process, unmanaged C++: Pointer to an array of faces
- VBA, VB.NET, C#, and C++/CLI: Not supported

## Remarks

See In-process Methods for details about this type of method.

Before calling this method, call IDimXpertFeature::GetFaceCount to get the value for the Count parameter.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
