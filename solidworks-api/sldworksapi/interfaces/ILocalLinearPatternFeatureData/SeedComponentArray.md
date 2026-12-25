---
type: property
interface: ILocalLinearPatternFeatureData
member: SeedComponentArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
readonly: false
---

# ILocalLinearPatternFeatureData.SeedComponentArray

Gets or sets the seed components for this linear component pattern feature.

## Signature

```csharp
System.Object SeedComponentArray {get; set;}
```

## Return Value

Array of seed component features

## Remarks

You can:
- use IFeature::GetSpecificFeature2 to get the IComponent2 object for each seed component.
- pass a mixed array of IComponent2 objects and IFeature objects representing components.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## Examples

- [Get and Set Seed Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Seed_Components_Example_VB.htm)
- [Get and Set Seed Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Seed_Components_Example_VBNET.htm)
- [Get and Set Seed Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Seed_Components_Example_CSharp.htm)

## See Also

- `ILocalLinearPatternFeatureData.GetSeedComponentCount`
- `ILocalLinearPatternFeatureData.IGetSeedComponentArray`
- `ILocalLinearPatternFeatureData.ISetSeedComponentArray`
