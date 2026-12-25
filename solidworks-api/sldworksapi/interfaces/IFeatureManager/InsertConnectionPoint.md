---
type: method
interface: IFeatureManager
member: InsertConnectionPoint
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP3
categories: [features]
---

# IFeatureManager.InsertConnectionPoint

Adds a connection point based on the selected entities.

## Signature

```csharp
System.Boolean InsertConnectionPoint(System.Int32 Type, System.Int32 SubType, System.Boolean ReverseDirection, System.Double Diameter, System.Double StubLength, System.Double MinimumStraight, System.Double EndLengthAdjustment, System.Double ConductorSplitLength, System.String SchematicPinID, System.Double CableWidth, System.Double CableThickness, System.Boolean SwitchPin1Position, System.String SpecificationFieldName, System.String SpecificationValue)
```

## Parameters

- `Type` (System.Int32): Route type as defined in swConnectionPointType_e
- `SubType` (System.Int32): Electrical route sub-type as defined in swElectricalConnectionPointType_e
- `ReverseDirection` (System.Boolean): True to flip the direction in which the route exits the fitting, false to not
- `Diameter` (System.Double): Nominal diameter (for pipe, tube, and electrical conduit fittings only)
- `StubLength` (System.Double):

  Default stub length to extend from the connector or fitting when inserted into routes

  NOTE: For ribbon cables, leave stub length at 0 or set it to a value greater than half the width of the cable to assure that folds made near the connector can be created properly.
- `MinimumStraight` (System.Double): Minimum straight length (for tubes only)
- `EndLengthAdjustment` (System.Double): End length adjustment (for tubes only)
- `ConductorSplitLength` (System.Double): Conductor split length (for electrical only)
- `SchematicPinID` (System.String): 2D schematic pin ID (for ribbon cables only)
- `CableWidth` (System.Double): Width (for ribbon cables only)
- `CableThickness` (System.Double): Cable thickness (for ribbon cables only)
- `SwitchPin1Position` (System.Boolean): Switch Pin1 position (for ribbon cables only)
- `SpecificationFieldName` (System.String): Specification field name (for pipes and tubes only)
- `SpecificationValue` (System.String): Specification value (for pipes and tubes only)

## Return Value

True if the connection is inserted, false if not

## Remarks

This method only works when the SOLIDWORKS Routing add-in is loaded (click Tools > Add-Ins and select SOLIDWORKS Routing). This method currently supports part documents only.

Use IModelDocExtension::SelectByID2 with:
- Mark = 1, which can be any one of the following entities to indicate the origin of a route:
  - Circular edge
  - Circular face
  - Face or plane plus a sketch point or vertex (select the plane or face where the routing segment exits the fitting, then select the sketch point that defines the end of the adjoining route segment)
- Mark = 2, which can be a reference axis or edge to indicate which entity to align the width of the cable (for ribbon cables only)

See the SOLIDWORKS Help for details about connection points and routing.

## Availability

SOLIDWORKS 2009 SP03, Revision Number 17.03

## Examples

- [Insert Connection Point (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Connection_Point_Example_CSharp.htm)
- [Insert Connection Point (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Connection_Point_Example_VBNET.htm)
- [Insert Connection Point (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Connection_Point_Example_VB.htm)

## See Also

- `IAssemblyDoc.GetRouteManager`
- `IModelDoc2.InsertRoutePoint`
- `IConnectionPointFeatureData`
