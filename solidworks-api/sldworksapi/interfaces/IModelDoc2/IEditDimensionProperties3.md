---
type: method
interface: IModelDoc2
member: IEditDimensionProperties3
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2005 SP0
categories: [core, dimensions, documents, ui]
---

# IModelDoc2.IEditDimensionProperties3

Obsolete. Superseded by IModelDocExtension::IEditDimensionProperties.

## Signature

```csharp
System.Boolean IEditDimensionProperties3(System.Int32 TolType, System.Double TolMax, System.Double TolMin, System.String TolMaxFit, System.String TolMinFit, System.Boolean UseDocPrec, System.Int32 Precision, System.Int32 ArrowsIn, System.Boolean UseDocArrows, System.Int32 Arrow1, System.Int32 Arrow2, System.String PrefixText, System.String SuffixText, System.Boolean ShowValue, System.String CalloutText1, System.String CalloutText2, System.Boolean CenterText, System.Int32 ConfigOption, System.Int32 Count, ref System.String ConfigNames)
```

## Parameters

- `TolType` (System.Int32): Type of tolerance as defined in swTolType_e
- `TolMax` (System.Double): Maximum value for the tolerance
- `TolMin` (System.Double): Minimum value for the tolerance
- `TolMaxFit` (System.String): Text for the maximum FIT value when using a fit tolerance type
- `TolMinFit` (System.String): Text for the minimum FIT value when using a fit tolerance type<
- `UseDocPrec` (System.Boolean): True to use the document's precision value, false to use the value specified for precision
- `Precision` (System.Int32): Precision value to use for this dimension if UseDocPrec is false
- `ArrowsIn` (System.Int32): Type of arrow to use on the first arrow of this dimension as defined in swArrowStyle_e if UseDocArrows is false
- `UseDocArrows` (System.Boolean): True to use the document's arrow types, false to use values specified for Arrow1 and Arrow2
- `Arrow1` (System.Int32): Type of arrow to use on the first arrow of this dimension as defined in swArrowStyle_e if UseDocArrows is false
- `Arrow2` (System.Int32): Type of arrow to use on the secondarrow of this dimension as defined in swArrowStyle_e if UseDocArrows is false
- `PrefixText` (System.String): Text for the prefix of the dimension
- `SuffixText` (System.String): Text for the suffix of the dimension
- `ShowValue` (System.Boolean): True to display the value of the dimension in the user interface, false to not
- `CalloutText1` (System.String): Callout text to display above the dimension
- `CalloutText2` (System.String): Callout text to display below the dimension
- `CenterText` (System.Boolean): True if you want to center the text in the dimension, false if not
- `ConfigOption` (System.Int32): Configuration options as defined swInConfigurationOpts_e
- `Count` (System.Int32): Number of configurations
- `ConfigNames` (System.String): Names of configurations to which to apply these edits (see Remarks)

## Return Value

True if the dimension is modified, false if not

## Remarks

This method always changes the dimension's parameters in the active configuration. For example, if you specify swSpecifyConfiguration for ConfigOption and do not specify the name of the active configuration in configNames, then the dimension's parameters in the active configuration are still affected.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IModelDoc2.EditDimensionProperties3`
