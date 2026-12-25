---
type: method
interface: IMoveFaceFeatureData
member: IGetTriadRotationParameters
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features, geometry]
---

# IMoveFaceFeatureData.IGetTriadRotationParameters

Gets the rotation parameters for this Move Face feature.

## Signature

```csharp
System.Double IGetTriadRotationParameters()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of six doubles (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

The first three doubles returned are the X, Y, and Z rotation origin parameters. The remaining three doubles returned are the X, Y, and Z rotation angle parameters.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IMoveFaceFeatureData.ISetTriadRotationParameters`
- `IMoveFaceFeatureData.TriadRotationParameters`
