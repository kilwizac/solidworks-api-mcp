---
type: property
interface: IUniversalJointMateFeatureData
member: EntitiesToMate
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IUniversalJointMateFeatureData.EntitiesToMate

Gets or sets the entities to mate in this universal joint mate.

## Signature

```csharp
System.Object EntitiesToMate {get; set;}
```

## Return Value

Array of two entities to mate (see Remarks)

## Remarks

Populate the array of this property with the cylindrical faces of two shaft components.

Instead of specifying this property, you can use IModelDocExtension::SelectByID2 to pre-select the entities to mate using Mark = 1. You can pre-select mate entities during mate creation, but not during mate editing.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IUniversalJointMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IUniversalJointMateFeatureData.html)
