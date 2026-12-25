---
type: method
interface: IFeatureManager
member: CreateFormTool2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [features]
---

# IFeatureManager.CreateFormTool2

Creates a forming tool feature with the specified point of insertion in a sheet metal part.

## Signature

```csharp
Feature CreateFormTool2(System.Double OriginX, System.Double OriginY)
```

## Parameters

- `OriginX` (System.Double): x coordinate of insertion point
- `OriginY` (System.Double): y coordinate of insertion point

## Return Value

IFeature

## Remarks

Before calling this method, call IModelDocExtension::SelectByID2:
1. with Append = True and Mark = 1 to select the stopping face.
2. (optional) one or more times with Append = True and Mark = 2 to select the faces to remove.

To insert a forming tool from the Design Library, call IFeatureManager::InsertFormToolFeature.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Create Forming Tool (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Forming_Tool_Example_VB.htm)
- [Create Forming Tool (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Forming_Tool_Example_VBNET.htm)
- [Create Forming Tool (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Forming_Tool_Example_CSharp.htm)
