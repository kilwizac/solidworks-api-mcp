---
type: property
interface: IHingeMateFeatureData
member: EntitiesToMate
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IHingeMateFeatureData.EntitiesToMate

Gets or sets the entities to mate in this hinge mate.

## Signature

```csharp
System.Object EntitiesToMate(System.Int32 EntityType) {get; set;}
```

## Parameters

- `EntityType` (System.Int32): Type of entity as defined in swHingeMateEntityType_e

## Return Value

Array of mate entities (see Remarks)

## Remarks

If EntityType is set to swHingeMateEntityType_e.:
- swHingeMateEntityType_Concentric, then select two mate entities as specified in the Remarks of IConcentricMateFeatureData::EntitiesToMate.
- swHingeMateEntityType_Coincident, then select two mate entities:
  1. plane or planar face
  2. another plane or planar face, edge, sketch point, reference point, or vertex
- swHingeMateEntityType_Angle, then select two faces. This type is valid only if IHingeMateFeatureData::AngleSelection is set to true.

Instead of specifying this property, you can use IModelDocExtension::SelectByID2 to pre-select the entities to mate using Mark = 1 for concentric entities, Mark = 32768 for coincident entities, and Mark = 65536 for angle faces. You can pre-select mate entities during mate creation, but not during mate editing.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IHingeMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IHingeMateFeatureData.html)
