---
type: method
interface: IDrawingDoc
member: CreateFlatPatternViewFromModelView2
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP2
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateFlatPatternViewFromModelView2

Obsolete. Superseded by IDrawingDoc::CreateFlatPatternViewFromModelView3.

## Signature

```csharp
System.Boolean CreateFlatPatternViewFromModelView2(System.String ModelName, System.String ConfigName, System.Double LocX, System.Double LocY, System.Double LocZ, System.Boolean HideBendLines)
```

## Parameters

- `ModelName` (System.String): Name of model
- `ConfigName` (System.String): Name of configuration
- `LocX` (System.Double): X coordinate
- `LocY` (System.Double): Y coordinate
- `LocZ` (System.Double): Z coordinate
- `HideBendLines` (System.Boolean): True hides bend lines, false does not

## Return Value

True if the flat-pattern view was created successfully, false if it was not

## Availability

SOLIDWORKS 2001Plus SP2, Revision Number 10.2

## See Also

- `IDrawingDoc.ChangeRefConfigurationOfFlatPatternView`
- `IDrawingDoc.CreateDrawViewFromModelView3`
