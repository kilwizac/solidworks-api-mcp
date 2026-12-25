---
type: property
interface: IGearMateFeatureData
member: EntitiesToMate
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IGearMateFeatureData.EntitiesToMate

Gets or sets the entities to mate in this gear mate.

## Signature

```csharp
System.Object EntitiesToMate {get; set;}
```

## Return Value

Array of two entities to mate (cylindrical or conical faces, axes, or linear edges)

## Remarks

Instead of specifying this property, you can use IModelDocExtension::SelectByID2 to pre-select the entities to mate using Mark = 1. You can pre-select mate entities during mate creation, but not during mate editing.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IGearMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGearMateFeatureData.html)
