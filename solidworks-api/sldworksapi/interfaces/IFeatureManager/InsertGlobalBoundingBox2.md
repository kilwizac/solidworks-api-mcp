---
type: method
interface: IFeatureManager
member: InsertGlobalBoundingBox2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2026 SP1
categories: [features]
---

# IFeatureManager.InsertGlobalBoundingBox2

Inserts the specified global bounding box using a custom coordinate system. See IFeatureManager::CreateDefinition and IBoundingBoxFeatureData.

## Signature

```csharp
System.Object InsertGlobalBoundingBox2(System.Int32 BBoxType, System.Int32 lwtaDirectionType, System.Boolean IncludeHiddenBodies, System.Boolean IncludeSurfaceBodies, out System.Int32 Status)
```

## Parameters

- `BBoxType` (System.Int32): Bounding Box fit type as defined in swGlobalBoundingBoxFitOptions_e (see Remarks)
- `lwtaDirectionType` (System.Int32): Direction type as defined by swGlobalBBoxLWTADirectionType_e
- `IncludeHiddenBodies` (System.Boolean): True to include hidden bodies, false to not
- `IncludeSurfaceBodies` (System.Boolean): True to include surfaces, false to not
- `Status` (System.Int32): Status as defined by swGlobalBoundingBoxResult_e

## Return Value

IFeature

## Remarks

If BBoxType is set to swGlobalBoundingBoxFitOptions_e.swBoundingBoxType_CustomPlane, then select a face or plane using IModelDocExtension::SelectByRay with TypeWanted set to swSelectType_e.swSelFACES before calling this method.

To display or hide the Bounding Box sketch, call IModelDoc2::SetUserPreferenceToggle to set swUserPreferenceToggle_e.swViewDispGlobalBBox to true or false, respectively.

After calling this method, use IModelDoc2::ClearSelection2 to clear the selection made when the Bounding Box is created.

## Availability

SOLIDWORKS 2026 SP01, Revision Number 34.1

## See Also

- `IFeatureManager.InsertGlobalBoundingBox`
- `IBoundingBoxFeatureData`
