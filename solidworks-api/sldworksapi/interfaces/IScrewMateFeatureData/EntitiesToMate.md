---
type: property
interface: IScrewMateFeatureData
member: EntitiesToMate
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IScrewMateFeatureData.EntitiesToMate

Gets or sets the entities to mate in this screw mate feature.

## Signature

```csharp
System.Object EntitiesToMate {get; set;}
```

## Return Value

Array of two cylindrical faces of the two components to mate (see Remarks)

## Remarks

Instead of specifying this property, you can use IModelDocExtension::SelectByID2 to pre-select the entities to mate using Mark = 1 for each entity. You can pre-select mate entities during mate creation, but not during mate editing.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IScrewMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IScrewMateFeatureData.html)
