---
type: method
interface: IDimXpertPart
member: IGetFeatures
returns: DimXpertFeature
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features, parts]
---

# IDimXpertPart.IGetFeatures

Gets all of the DimXpert features in the model.

## Signature

```csharp
DimXpertFeature IGetFeatures(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of DimXpert features

## Return Value

- in-process, unmanaged C++: Pointer to an array of IDimXpertFeature
- VBA, VB.NET, C#, and C++/CLI: Not supported

## Remarks

See In-process Methods for details about this type of method.

Before calling this method, call IDimXpertPart::GetFeatureCount to get the value for the Count parameter.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
