---
type: method
interface: IFeatureManager
member: InsertCombineFeature
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IFeatureManager.InsertCombineFeature

Combines the specified bodies in the multibody part to create a combine feature.

## Signature

```csharp
Feature InsertCombineFeature(System.Int32 OperationType, Body2 MainBody, System.Object ToolVar)
```

## Parameters

- `OperationType` (System.Int32): Operation as defined in swBodyOperationType_e
- `MainBody` (Body2):

  | If OperationType is... | Then set MainBody to... |
  |---|---|
  | swBodyOperationType_e.SWBODYADD | Nothing or null |
  | swBodyOperationType_e.SWBODYCUT | Target body |
  | swBodyOperationType_e.SWBODYINTERSECT | Nothing or null |

  (See Remarks)
- `ToolVar` (System.Object): Array of bodies to combine (see Remarks)

## Return Value

IFeature

## Remarks

You can either call this method, directly passing in the bodies with MainBody and ToolVar, or you can:
1. Select the bodies using IModelDocExtension::SelectByID2 as follows:
   | To select... | Use Mark... |
   |---|---|
   | MainBody | 1 |
   | ToolVar bodies | 2 |
2. Call this method, setting MainBody to Nothing or null and ToolVar to an empty array.

See the SOLIDWORKS Help for more information about the combine feature.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Combine Bodies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Combine_Bodies_Example_CSharp.htm)
- [Combine Bodies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Combine_Bodies_Example_VBNET.htm)
- [Combine Bodies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Combine_Bodies_Example_VB.htm)

## See Also

- `IFeatureManager.IInsertCombineFeature`
- `ICombineBodiesFeatureData`
