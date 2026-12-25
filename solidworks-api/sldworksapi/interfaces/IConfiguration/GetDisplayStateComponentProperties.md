---
type: method
interface: IConfiguration
member: GetDisplayStateComponentProperties
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# IConfiguration.GetDisplayStateComponentProperties

Gets the components and their material properties in the specified display state.

## Signature

```csharp
System.Object GetDisplayStateComponentProperties(System.String DisplayStateName, out System.Object Components)
```

## Parameters

- `DisplayStateName` (System.String): Name of the display state
- `Components` (System.Object): Array of IComponent2s

## Return Value

Array of component properties (see Remarks)

## Remarks

The material values returned include the face color (R,G,B values), reflectivity (ambient, diffuse, specular, shininess), transparency, and emission. Valid values are from 0 to 1 for all variables.

If the return value is all -1 values, then material property values are not assigned to the feature.

The format of the return value is an array of doubles as follows:

[ R, G, B, Ambient, Diffuse, Specular, Shininess, Transparency, Emission ]

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IConfiguration.GetDisplayStateBodyProperties`
- `IConfiguration.GetDisplayStateComponentVisibility`
- `IConfiguration.GetDisplayStateFaceProperties`
- `IConfiguration.GetDisplayStateFeatureProperties`
- `IConfiguration.GetDisplayStateProperties`
- `IConfiguration.GetDisplayStates`
- `IConfiguration.GetDisplayStatesCount`
