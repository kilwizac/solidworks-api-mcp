---
type: method
interface: ISketchBlockDefinition
member: IGetDisplayDimensions
returns: DisplayDimension
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [dimensions, sketches]
---

# ISketchBlockDefinition.IGetDisplayDimensions

Gets the display dimensions in this block definition.

## Signature

```csharp
DisplayDimension IGetDisplayDimensions(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of display dimensions

## Return Value

- in-process, unmanaged C++: Pointer to an array of display dimensions

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISketchBlockDefinition::GetDisplayDimensionCount before calling this method to get the value of Count.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockDefinition.GetDisplayDimensions`
