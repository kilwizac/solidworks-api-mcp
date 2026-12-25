---
type: method
interface: IMoveFaceFeatureData
member: ISetTriadRotationParameters
returns: void
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features, geometry]
---

# IMoveFaceFeatureData.ISetTriadRotationParameters

Sets the rotation parameters for this Move Face feature.

## Signature

```csharp
void ISetTriadRotationParameters(ref System.Double RotationParameters)
```

## Parameters

- `RotationParameters` (System.Double):

  - in-process, unmanaged C++: pointer to an array of six doubles for the rotation parameters (see Remarks)
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

The first three doubles are the X, Y, and Z rotation origin parameters. The remaining three doubles are the X, Y, and Z rotation angle parameters.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IMoveFaceFeatureData.IGetTriadRotationParameters`
- `IMoveFaceFeatureData.TriadRotationParameters`
