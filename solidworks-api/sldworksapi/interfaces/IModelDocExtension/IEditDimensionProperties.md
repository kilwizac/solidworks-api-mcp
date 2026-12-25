---
type: method
interface: IModelDocExtension
member: IEditDimensionProperties
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [core, dimensions, ui]
---

# IModelDocExtension.IEditDimensionProperties

Edits the selected dimension.

## Signature

```csharp
System.Boolean IEditDimensionProperties(System.Int32 TolType, System.Double TolMax, System.Double TolMin, System.String TolMaxFit, System.String TolMinFit, System.Boolean UseDocPrec, System.Int32 Precision, System.Int32 ArrowsIn, System.Boolean UseDocArrows, System.Int32 Arrow1, System.Int32 Arrow2, System.String PrefixText, System.String SuffixText, System.Boolean ShowValue, System.String CalloutText1, System.String CalloutText2, System.String DimensionLowerText, System.Boolean CenterText, System.Int32 ConfigOption, System.Int32 Count, ref System.String ConfigNames)
```

## Parameters

- `TolType` (System.Int32): Type of tolerance as defined in swTolType_e
- `TolMax` (System.Double): Maximum value for the tolerance
- `TolMin` (System.Double): Minimum value for the tolerance
- `TolMaxFit` (System.String): Text for the maximum FIT value when using a fit tolerance type
- `TolMinFit` (System.String): Text for the minimum FIT value when using a fit tolerance type
- `UseDocPrec` (System.Boolean): True to use the document's precision value, false to use value specified for Precision
- `Precision` (System.Int32): Precision to use for this dimension if UseDocPrec is false
- `ArrowsIn` (System.Int32): Arrow direction as defined in swDimensionArrowsSide_e
- `UseDocArrows` (System.Boolean): True to use the document's arrow types, false to use values specified for Arrow1 and Arrow2
- `Arrow1` (System.Int32): Type of arrow to use for the first arrow of this dimension as defined in swArrowStyle_e if UseDocArrows is false
- `Arrow2` (System.Int32): Type of arrow to use for the second arrow of this dimension as defined in swArrowStyle_e if UseDocArrows is false
- `PrefixText` (System.String): Text for the prefix of the dimension
- `SuffixText` (System.String): Text for the suffix of the dimension
- `ShowValue` (System.Boolean): True to display the value of the dimension in the user interface, false to not
- `CalloutText1` (System.String): Callout text to display above the dimension
- `CalloutText2` (System.String): Callout text to display below the dimension
- `DimensionLowerText` (System.String): Text to display below the dimension line; valid for display dimensions in drawings only
- `CenterText` (System.Boolean): True to center the text in the dimension, false to not
- `ConfigOption` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Count` (System.Int32): Number of configurations
- `ConfigNames` (System.String):

  - in-process, unmanaged C++: Pointer to an array of configuration names to which to apply these edits (see Remarks)
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Return Value

True if the dimension is modified, false if not

## Remarks

This method:
- always changes the dimension's parameters in the active configuration. For example, if you specify swInConfigurationOpts_e.swSpecifyConfiguration for ConfigOption and do not specify the name of the active configuration in ConfigNames, then the dimension parameters in the active configuration are affected.
- does not support hole callouts.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `IModelDocExtension.EditDimensionProperties`
