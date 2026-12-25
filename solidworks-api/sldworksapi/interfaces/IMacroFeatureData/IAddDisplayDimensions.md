---
type: method
interface: IMacroFeatureData
member: IAddDisplayDimensions
returns: void
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [dimensions, features]
---

# IMacroFeatureData.IAddDisplayDimensions

Adds the specified display dimensions to this macro feature.

## Signature

```csharp
void IAddDisplayDimensions(System.Int32 DimCount, ref System.Int32 DimTypes, ref System.Double DimValues)
```

## Parameters

- `DimCount` (System.Int32): Number of display dimensions
- `DimTypes` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of display dimension types as defined swDimensionType_e
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.
- `DimValues` (System.Double):

  - in-process, unmanaged C++: Pointer to an array of display dimension values
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0
